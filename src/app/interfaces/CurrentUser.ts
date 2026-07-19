export interface CurrentUser {
  id: number;
  username: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  groups: string[];
}
