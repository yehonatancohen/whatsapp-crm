import { Client, LocalAuth } from 'whatsapp-web.js';
import type { Browser } from 'puppeteer';
import { AccountStatus, AccountResponse } from '../types';
import { launchStealthBrowser } from './BrowserLauncher';

export class WhatsAppInstance {
  public id: string;
  public status: AccountStatus;
  public qrCode: string | null = null;
  public error: string | null = null;

  private client: Client | null = null;
  private browser: Browser | null = null;
  private proxy?: string;

  constructor(id: string, proxy?: string) {
    this.id = id;
    this.proxy = proxy;
    this.status = AccountStatus.INITIALIZING;
  }

  async initialize(): Promise<void> {
    try {
      // Step 1: Launch a stealth browser with the assigned proxy
      this.browser = await launchStealthBrowser(this.proxy);
      const wsEndpoint = this.browser.wsEndpoint();

      // Step 2: Create whatsapp-web.js client connected to our stealth browser
      this.client = new Client({
        authStrategy: new LocalAuth({ clientId: this.id }),
        puppeteer: {
          browserWSEndpoint: wsEndpoint,
        },
      });

      this.attachEventHandlers();

      // Step 3: Initialize — this blocks until disconnected or error
      await this.client.initialize();
    } catch (err: unknown) {
      this.status = AccountStatus.DISCONNECTED;
      this.error = err instanceof Error ? err.message : 'Failed to initialize';
      console.error(`[${this.id}] Initialization error:`, this.error);
    }
  }

  private attachEventHandlers(): void {
    if (!this.client) return;

    this.client.on('qr', (qr: string) => {
      try {
        console.log(`[${this.id}] QR code received`);
        this.qrCode = qr;
        this.status = AccountStatus.QR_READY;
      } catch (err: unknown) {
        this.error = err instanceof Error ? err.message : 'QR handler error';
      }
    });

    this.client.on('authenticated', () => {
      try {
        console.log(`[${this.id}] Authenticated`);
        this.status = AccountStatus.AUTHENTICATED;
        this.qrCode = null;
      } catch (err: unknown) {
        this.error = err instanceof Error ? err.message : 'Auth handler error';
      }
    });

    this.client.on('ready', () => {
      try {
        console.log(`[${this.id}] Client ready`);
        this.status = AccountStatus.AUTHENTICATED;
        this.qrCode = null;
      } catch (err: unknown) {
        this.error = err instanceof Error ? err.message : 'Ready handler error';
      }
    });

    this.client.on('disconnected', (reason: string) => {
      try {
        console.log(`[${this.id}] Disconnected: ${reason}`);
        this.status = AccountStatus.DISCONNECTED;
        this.error = reason;
        this.qrCode = null;
      } catch (err: unknown) {
        this.error = err instanceof Error ? err.message : 'Disconnect handler error';
      }
    });

    this.client.on('auth_failure', (msg: string) => {
      try {
        console.log(`[${this.id}] Auth failure: ${msg}`);
        this.status = AccountStatus.DISCONNECTED;
        this.error = `Auth failure: ${msg}`;
      } catch (err: unknown) {
        this.error = err instanceof Error ? err.message : 'Auth failure handler error';
      }
    });
  }

  async destroy(): Promise<void> {
    try {
      if (this.client) await this.client.destroy();
    } catch {
      // Swallow — client may already be dead
    }
    try {
      if (this.browser) await this.browser.close();
    } catch {
      // Swallow — browser may already be closed
    }
    this.client = null;
    this.browser = null;
  }

  /** Exposes the underlying Client for warmup operations. Returns null if not ready. */
  getClient(): Client | null {
    return this.client;
  }

  toResponse(): AccountResponse {
    return {
      id: this.id,
      status: this.status,
      qrCode: this.qrCode,
      error: this.error,
      name: this.client?.info?.pushname,
      phoneNumber: this.client?.info?.wid?.user,
    };
  }
}
