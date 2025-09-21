<script setup lang='ts'>
import { ref } from "vue";

const email = ref("");
const password = ref("");
const formErrorVerification = ref("" as string | undefined);

const authStore = useAuthStore();

async function handleSignIn() {
	if (!verifyForm()) return;
	await authStore.signInEmail(email.value, password.value);

	if (authStore.errorMessage) {
		return;
	}

	navigateTo("/");
}

function verifyForm() {
	formErrorVerification.value = "";
	if (!email.value.trim() || !password.value.trim()) {
		formErrorVerification.value = "Tous les champs sont requis.";
		return false;
	}
	return true;
}
</script>

<template>
	<div class="min-h-screen flex items-center justify-center bg-base-100">
		<form
			class="w-full max-w-md bg-base-200 p-8 rounded-xl shadow-lg space-y-5"
			@submit.prevent="handleSignIn"
		>
			<h2 class="text-2xl font-bold text-center mb-2">
				Connexion
			</h2>
			<p
				v-if="formErrorVerification"
				class="text-error text-center mb-2"
			>
				{{ formErrorVerification }}
			</p>
			<div
				v-if="authStore.errorMessage"
				class="toast toast-top toast-end mt-19"
			>
				<div class="alert alert-error">
					<span>{{ authStore.errorMessage }}</span>
				</div>
			</div>

			<div>
				<label class="label">
					<span class="label-text">Email</span>
				</label>
				<input
					v-model="email"
					type="email"
					class="input input-bordered w-full"
					placeholder="Votre email"
				>
			</div>

			<div>
				<label class="label">
					<span class="label-text">Mot de passe</span>
				</label>
				<input
					v-model="password"
					type="password"
					class="input input-bordered w-full"
					placeholder="Mot de passe"
				>
			</div>

			<button
				type="submit"
				class="btn btn-neutral w-full mt-2"
			>
				Se connecter
			</button>

			<div class="text-center mt-4">
				<span>Pas encore inscrit ? </span>
				<NuxtLink
					to="/inscription"
					class="link link-primary"
				>Créer un compte</NuxtLink>
			</div>
		</form>
	</div>
</template>

<style scoped>
</style>
