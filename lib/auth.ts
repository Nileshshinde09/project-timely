import { PrismaAdapter } from "@auth/prisma-adapter"
import { PrismaClient } from "@prisma/client"
import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import { compare,  } from "bcrypt"
import type { JWT } from "next-auth/jwt"
import type { NextAuthOptions, User } from "next-auth"
import type { Session } from "next-auth"
const prisma = new PrismaClient()

export const authOptions:NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
      
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });
        if (!user) {
          return null;
        }
      
        if (!user.password) {
         
          return null;
        }
        const isPasswordValid = await compare(credentials.password, user.password);
      
        if (!isPasswordValid) {
      
          return null;
        }
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          username: user.username,
          
        };
      },
    }),
  ],
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }:{session:Session,token:JWT}) {
      if (token) {
        session.user.id = token.id
        session.user.username = token.username
        session.user.email = token.email
        session.user.name = token.name
      }
      return session
    },
    async jwt({ token, user }:{token:JWT,user:User}) {
      if (user) {
        token.id = user.id
        token.username = user.username
        token.email =user.email
        token.name = user.name
      }
      return token
    },
  },
}