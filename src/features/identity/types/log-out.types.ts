export interface LogOut {
    isLoggingOut: boolean;
    handleLogOut: () => Promise<void>;
}
