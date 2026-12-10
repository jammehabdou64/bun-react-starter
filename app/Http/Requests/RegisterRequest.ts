import { FormRequest } from "javel-jcc";

export class RegisterRequest extends FormRequest<{
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}> {
  override authorize(): boolean {
    return true;
  }

  override rules() {
    return {
      name: "required",
      email: "required|email|unique:users,email",
      password: "required|min:8|confirmed",
    };
  }
}
