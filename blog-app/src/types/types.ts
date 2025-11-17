export type userType = {
    name: string ,
    password: string,
    email: string
}
export type ThemeState = {
    mode: 'light' | 'dark';
  };

export type UserState = {
    user: userType | null;
    token: string;
    loading: boolean;
    error: string | null | undefined;
  };