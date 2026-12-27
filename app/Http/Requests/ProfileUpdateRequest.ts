import { Auth, FormRequest } from "javel-jcc";

export class ProfileUpdateRequest extends FormRequest<{
  name: string;
  email: string;
}> {
  authorize(): boolean {
    return true;
  }

  async rules() {
    const user = await Auth.user();
    const id = user?.getAuthIdentifier() ?? "0";
    return {
      name: "required",
      email: `required|email|unique:users,email,${id},id`,
    };
  }
}
