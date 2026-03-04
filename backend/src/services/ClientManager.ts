import { WhatsAppInstance } from './WhatsAppInstance';
import { AccountStatus, AccountResponse } from '../types';


export class ClientManager {
  private static instance: ClientManager;
  private instances: Map<string, WhatsAppInstance> = new Map();

  private constructor() { }

  static getInstance(): ClientManager {
    if (!ClientManager.instance) {
      ClientManager.instance = new ClientManager();
    }
    return ClientManager.instance;
  }

  addAccount(id: string, proxy?: string): AccountResponse {
    if (this.instances.has(id)) {
      throw new Error(`Account "${id}" already exists`);
    }

    const instance = new WhatsAppInstance(id, proxy);
    this.instances.set(id, instance);

    // Fire-and-forget: initialize in the background so the API responds immediately.
    // Errors are caught inside initialize() and reflected in instance.status/error.
    instance.initialize().catch((err: unknown) => {
      console.error(`[${id}] Background init error:`, err);
      instance.status = AccountStatus.DISCONNECTED;
      instance.error = err instanceof Error ? err.message : 'Unknown init error';
    });

    return instance.toResponse();
  }

  getAccount(id: string): AccountResponse | null {
    const inst = this.instances.get(id);
    return inst ? inst.toResponse() : null;
  }

  getAllAccounts(): AccountResponse[] {
    return Array.from(this.instances.values()).map((inst) => inst.toResponse());
  }

  /** Returns instances that are fully authenticated — used by the warmup scheduler. */
  getAuthenticatedInstances(): WhatsAppInstance[] {
    return Array.from(this.instances.values())
      .filter((inst) => inst.status === AccountStatus.AUTHENTICATED);
  }

  async removeAccount(id: string): Promise<boolean> {
    const inst = this.instances.get(id);
    if (!inst) return false;
    await inst.destroy();
    this.instances.delete(id);
    return true;
  }
}
