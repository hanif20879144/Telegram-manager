"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const ipc_1 = require("../shared/ipc");
const api = {
    getAppState: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.getAppState),
    saveCredentials: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.saveCredentials, input),
    clearCredentials: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.clearCredentials),
    startAddAccount: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.startAddAccount),
    submitPhoneNumber: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.submitPhoneNumber, input),
    requestQrLogin: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.requestQrLogin),
    submitAuthCode: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.submitAuthCode, input),
    resendAuthCode: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.resendAuthCode),
    submitPassword: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.submitPassword, input),
    submitEmailAddress: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.submitEmailAddress, input),
    submitEmailCode: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.submitEmailCode, input),
    cancelPendingLogin: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.cancelPendingLogin),
    listAccounts: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.listAccounts),
    selectAccount: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.selectAccount, input),
    logoutAccount: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.logoutAccount, input),
    reconnectAccount: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.reconnectAccount, input),
    syncAccount: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.syncAccount, input),
    syncAllAccounts: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.syncAllAccounts),
    getDashboardCounts: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.getDashboardCounts, input),
    listChats: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.listChats, input),
    listContacts: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.listContacts, input),
    setTheme: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.setTheme, input),
    openDataFolder: () => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.openDataFolder),
    deleteAllLocalData: (input) => electron_1.ipcRenderer.invoke(ipc_1.IPC_CHANNELS.deleteAllLocalData, input),
    onEvent: (listener) => {
        const wrapped = (_event, payload) => {
            listener(payload);
        };
        electron_1.ipcRenderer.on(ipc_1.IPC_CHANNELS.eventPush, wrapped);
        return () => {
            electron_1.ipcRenderer.removeListener(ipc_1.IPC_CHANNELS.eventPush, wrapped);
        };
    },
};
electron_1.contextBridge.exposeInMainWorld('telegramManager', api);
//# sourceMappingURL=index.js.map