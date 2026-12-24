import { contextBridge, ipcRenderer, type IpcRendererEvent } from 'electron';
import { IPC_CHANNELS, type TelegramManagerApi } from '../shared/ipc';
import type { AppEventPayload } from '../shared/types';

const api: TelegramManagerApi = {
  getAppState: () => ipcRenderer.invoke(IPC_CHANNELS.getAppState),
  saveCredentials: (input) => ipcRenderer.invoke(IPC_CHANNELS.saveCredentials, input),
  clearCredentials: () => ipcRenderer.invoke(IPC_CHANNELS.clearCredentials),
  startAddAccount: () => ipcRenderer.invoke(IPC_CHANNELS.startAddAccount),
  submitPhoneNumber: (input) => ipcRenderer.invoke(IPC_CHANNELS.submitPhoneNumber, input),
  requestQrLogin: () => ipcRenderer.invoke(IPC_CHANNELS.requestQrLogin),
  submitAuthCode: (input) => ipcRenderer.invoke(IPC_CHANNELS.submitAuthCode, input),
  resendAuthCode: () => ipcRenderer.invoke(IPC_CHANNELS.resendAuthCode),
  submitPassword: (input) => ipcRenderer.invoke(IPC_CHANNELS.submitPassword, input),
  submitEmailAddress: (input) => ipcRenderer.invoke(IPC_CHANNELS.submitEmailAddress, input),
  submitEmailCode: (input) => ipcRenderer.invoke(IPC_CHANNELS.submitEmailCode, input),
  cancelPendingLogin: () => ipcRenderer.invoke(IPC_CHANNELS.cancelPendingLogin),
  listAccounts: () => ipcRenderer.invoke(IPC_CHANNELS.listAccounts),
  selectAccount: (input) => ipcRenderer.invoke(IPC_CHANNELS.selectAccount, input),
  logoutAccount: (input) => ipcRenderer.invoke(IPC_CHANNELS.logoutAccount, input),
  reconnectAccount: (input) => ipcRenderer.invoke(IPC_CHANNELS.reconnectAccount, input),
  syncAccount: (input) => ipcRenderer.invoke(IPC_CHANNELS.syncAccount, input),
  syncAllAccounts: () => ipcRenderer.invoke(IPC_CHANNELS.syncAllAccounts),
  getDashboardCounts: (input) => ipcRenderer.invoke(IPC_CHANNELS.getDashboardCounts, input),
  listChats: (input) => ipcRenderer.invoke(IPC_CHANNELS.listChats, input),
  listContacts: (input) => ipcRenderer.invoke(IPC_CHANNELS.listContacts, input),
  setTheme: (input) => ipcRenderer.invoke(IPC_CHANNELS.setTheme, input),
  openDataFolder: () => ipcRenderer.invoke(IPC_CHANNELS.openDataFolder),
  deleteAllLocalData: (input) => ipcRenderer.invoke(IPC_CHANNELS.deleteAllLocalData, input),
  onEvent: (listener: (event: AppEventPayload) => void) => {
    const wrapped = (_event: IpcRendererEvent, payload: AppEventPayload) => {
      listener(payload);
    };
    ipcRenderer.on(IPC_CHANNELS.eventPush, wrapped);
    return () => {
      ipcRenderer.removeListener(IPC_CHANNELS.eventPush, wrapped);
    };
  },
};

contextBridge.exposeInMainWorld('telegramManager', api);
