export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
  permissions: ReadonlySet<string>;
  brandIds: readonly string[];
  isOwner: boolean;
};

export type RequestAuth = {
  user: AuthUser;
  sessionId: string;
};

declare module "fastify" {
  interface FastifyRequest {
    auth: RequestAuth | null;
    requestId: string;
  }
}
