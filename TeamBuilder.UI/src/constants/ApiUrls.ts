export class ApiUrls {
    public static readonly PlayersEndpoint = 'Players'
    public static readonly UsersEndpoint = 'Users'
    public static readonly GroupsEndpoint = 'Groups'
    public static readonly MatchesEndpoint = 'Matches'
    public static readonly AuthenticationEndpoint = 'Authentication'
    public static get BaseUrl(): string {
        if (import.meta.env.DEV) {
            // dev server: the API runs on the same host (localhost, 127.0.0.1, LAN address, ...)
            return `http://${location.hostname}:5032/`;
        }
        // the built UI is served by the API itself (locally and in production)
        return `${location.origin}/`;
    }
}