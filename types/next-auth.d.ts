import type { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      username?: string | null
      emailVerified?:boolean
      isAdmin?:boolean
    } & DefaultSession["user"]
  }

  interface User {
    username?: string | null
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    username?: string | null
  }
}

