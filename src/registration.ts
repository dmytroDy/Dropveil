export interface RegistrationData {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export function validateRegistration(data: RegistrationData): string[] {
    const errors: string[] = [];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!data.fullName.trim()) {
        errors.push("Full name is required");
    }

    if (!data.email.trim()) {
        errors.push("Email is required");
    } else if (!emailPattern.test(data.email.trim())) {
        errors.push("Email format is invalid");
    }

    if (data.password.length < 8) {
        errors.push("Password must be at least 8 characters long");
    }

    if (!data.confirmPassword) {
        errors.push("Password confirmation is required");
    } else if (data.password !== data.confirmPassword) {
        errors.push("Passwords do not match");
    }

    return errors;
}