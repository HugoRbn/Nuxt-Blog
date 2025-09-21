import { defineStore } from "pinia";
import { authClient } from "~~/server/lib/auth-client";

export const useAuthStore = defineStore("authStore", () => {
	const session = authClient.useSession();
	const user = computed(() => session.value.data?.user);
	const loading = computed(() => session.value.isPending || session.value.isRefetching);
	const errorMessage = ref("" as string | undefined);
	const successMessage = ref("" as string | undefined);

	async function signInEmail(email: string, password: string) {
		const res = await authClient.signIn.email({
			email: email,
			password: password,
		});

		if (res.error) {
			errorMessage.value = res.error.message;
			setTimeout(() => errorMessage.value = undefined, 3000);
			return;
		}
		successMessage.value = "Connecté avec succès !";
		setTimeout(() => successMessage.value = undefined, 3000);
	}

	return {
		signInEmail,
		user,
		loading,
		errorMessage,
		successMessage,
	};
});
