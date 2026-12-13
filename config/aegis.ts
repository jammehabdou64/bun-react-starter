export const aegis = {
  /*
  |--------------------------------------------------------------------------
  | Aegis Guard
  |--------------------------------------------------------------------------
  |
  | Which authentication guard Aegis-managed flows use. This value should
  | correspond to one of the guards in your "auth" configuration. Custom
  | authentication callbacks you register yourself receive the request
  | directly and should pass this guard to auth().attempt() themselves.
  |
  */

  guard: "web",

  /*
  |--------------------------------------------------------------------------
  | Aegis Password Broker
  |--------------------------------------------------------------------------
  |
  | Which password broker (entry under auth.passwords) Aegis reset flows
  | use. The named entry's provider, table, and expiry are read from
  | config/auth.ts.
  |
  */

  passwords: "users",

  /*
  |--------------------------------------------------------------------------
  | Username / Email
  |--------------------------------------------------------------------------
  |
  | "username" is the login identifier field: Aegis uses it for its
  | limiter key, login failure errors, and registration lowercasing.
  | "email" names the field on the forgot/reset password requests
  | (its value is still passed to the broker as the email address).
  | Keep both aligned with your forms.
  |
  */

  username: "email",

  email: "email",

  /*
  |--------------------------------------------------------------------------
  | Lowercase Usernames
  |--------------------------------------------------------------------------
  |
  | Lowercase the username field on registration input and in the login
  | limiter key, for case-sensitive string columns. Authentication
  | callbacks receive the raw input and may lowercase it themselves.
  |
  */

  lowercase_usernames: true,

  /*
  |--------------------------------------------------------------------------
  | Home Path
  |--------------------------------------------------------------------------
  |
  | Where users land after login, registration verification, and
  | password confirmation when no intended URL is stored. The route
  | itself (the starter's /dashboard) is yours to define.
  |
  */

  home: "/dashboard",

  /*
  |--------------------------------------------------------------------------
  | Aegis Routes Prefix / Domain
  |--------------------------------------------------------------------------
  |
  | Optional prefix or domain applied to every route Aegis registers.
  | Empty prefix and null domain keep the current top-level paths.
  |
  */

  prefix: "",

  domain: null,

  /*
  |--------------------------------------------------------------------------
  | Aegis Routes Middleware
  |--------------------------------------------------------------------------
  |
  | Base middleware for Aegis routes, replacing the default "web" group.
  | Route-specific middleware (guest, auth, throttle) still applies on
  | top of it.
  |
  */

  middleware: ["web"],

  /*
  |--------------------------------------------------------------------------
  | Rate Limiting
  |--------------------------------------------------------------------------
  |
  | The named limiter applied to POST /login (5 attempts per minute per
  | username + IP, defined by Aegis.initialize()). Rename it here to
  | register your own limiter under a different name.
  |
  */

  limiters: {
    login: "aegis-login",
  },

  /*
  |--------------------------------------------------------------------------
  | Views
  |--------------------------------------------------------------------------
  |
  | Register the GET routes that return login/registration/reset/etc.
  | pages. Disable when your application serves its own pages elsewhere;
  | the POST actions are controlled by "features" below.
  |
  */

  views: true,

  /*
  |--------------------------------------------------------------------------
  | Features
  |--------------------------------------------------------------------------
  |
  | Optional Aegis features. Remove a name to disable that part:
  | "registration" (register view + action), "resetPasswords" (forgot/
  | reset views + actions), "emailVerification" (prompt, signed link,
  | resend, and the deferred mail on register/unverified login),
  | "confirmPasswords" (confirmation page + action). The
  | "password.confirm" middleware alias is always registered.
  |
  */

  features: [
    "registration",
    "resetPasswords",
    "emailVerification",
    "confirmPasswords",
  ],
};
