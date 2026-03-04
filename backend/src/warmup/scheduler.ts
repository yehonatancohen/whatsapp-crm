import { ClientManager } from '../services/ClientManager';
import { resolveSpintax, simulateHumanSend } from './index';

// A simple pool of templates for testing. 
// Can be moved to a configuration file or database later.
const TEMPLATES = [
    "{Hey|Hi|{Yo|Sup}} {bro|man|dude}, {what's up?|how are you?|how's it going?}",
    "Just checking in, {everything good?|all good?|how have you been?}",
    "{Good morning|Morning}, {hope you have a good one|have a great day}!",
    "{Yo|Hey}, let me know when you're {free|around} to chat."
];

function randFloat(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

export class WarmupScheduler {
    private isRunning = false;
    private timer: NodeJS.Timeout | null = null;

    constructor(
        private minIntervalMs: number = 2 * 60 * 1000, // Default: 2 mins
        private maxIntervalMs: number = 8 * 60 * 1000  // Default: 8 mins
    ) { }

    public start() {
        if (this.isRunning) return;
        this.isRunning = true;
        console.log('[WarmupScheduler] Started.');
        this.scheduleNext();
    }

    public stop() {
        this.isRunning = false;
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
        console.log('[WarmupScheduler] Stopped.');
    }

    private scheduleNext() {
        if (!this.isRunning) return;

        // Pick a random interval between min and max
        const nextInterval = randFloat(this.minIntervalMs, this.maxIntervalMs);
        console.log(`[WarmupScheduler] Next warmup cycle in ${(nextInterval / 60000).toFixed(2)} minutes.`);

        this.timer = setTimeout(async () => {
            try {
                await this.runCycle();
            } catch (err) {
                console.error('[WarmupScheduler] Error in cycle:', err);
            } finally {
                // Schedule the next one regardless of success/fail
                this.scheduleNext();
            }
        }, nextInterval);
    }

    private async runCycle() {
        const manager = ClientManager.getInstance();
        const instances = manager.getAuthenticatedInstances();

        if (instances.length < 2) {
            console.log('[WarmupScheduler] Not enough authenticated instances to run cycle (need at least 2).');
            return;
        }

        // Pick two random, unique instances (Account A -> Account B)
        const indexA = Math.floor(Math.random() * instances.length);
        let indexB = Math.floor(Math.random() * instances.length);
        while (indexB === indexA) {
            indexB = Math.floor(Math.random() * instances.length);
        }

        const instanceA = instances[indexA];
        const instanceB = instances[indexB];

        const clientA = instanceA.getClient();
        const clientB = instanceB.getClient();

        if (!clientA || !clientB) {
            console.log('[WarmupScheduler] Client missing from instance; skipping cycle.');
            return;
        }

        // Get Account B's exact WhatsApp ID.
        // whatsapp-web.js populates `client.info.wid._serialized` upon authentication.
        const widB = clientB.info?.wid?._serialized;
        if (!widB) {
            console.log(`[WarmupScheduler] Could not resolve WhatsApp ID for Account ${instanceB.id}. Skipping.`);
            return;
        }

        const template = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
        const message = resolveSpintax(template);

        console.log(`[WarmupScheduler] Warmup initiated: [${instanceA.id}] -> [${instanceB.id}]`);

        // Simulate human typing delay and send
        await simulateHumanSend(clientA, widB, message);

        console.log(`[WarmupScheduler] Finished sending: "${message}"`);
    }
}
