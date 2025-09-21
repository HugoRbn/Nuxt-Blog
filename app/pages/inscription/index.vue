<script setup lang="ts">
import { ref } from "vue";
import { authClient } from "~~/server/lib/auth-client";

const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const formErrorVerification = ref("" as string | undefined);

async function handleSignUp() {
	if (!verifyForm()) return;

	const response = await authClient.signUp.email({
		email: email.value,
		password: password.value,
		name: name.value,
	});
	if (response.error) {
		formErrorVerification.value = response.error.message;
	}
	else {
		navigateTo("/connexion");
	}
}

function verifyForm() {
	formErrorVerification.value = "";
	if (!name.value || !email.value || !password.value || !confirmPassword.value) {
		formErrorVerification.value = "Tous les champs sont requis.";
		return false;
	}
	if (password.value !== confirmPassword.value) {
		formErrorVerification.value = "Les mots de passe ne correspondent pas.";
		return false;
	}
	return true;
}
</script>

<template>
	<div class="min-h-screen flex items-center justify-center bg-base-100">
		<form
			class="w-full max-w-md bg-base-200 p-8 rounded-xl shadow-lg space-y-5"
			@submit.prevent="handleSignUp"
		>
			<h2 class="text-2xl font-medium text-center mb-2">
				Inscription
			</h2>
			<p
				v-if="formErrorVerification"
				class="text-error text-center mb-2"
			>
				{{ formErrorVerification }}
			</p>

			<div>
				<label class="label">
					<span class="label-text">Pseudo</span>
				</label>
				<input
					v-model="name"
					type="text"
					class="input input-bordered w-full"
					placeholder="Votre pseudo"
				>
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

			<div>
				<label class="label">
					<span class="label-text">Vérification du mot de passe</span>
				</label>
				<input
					v-model="confirmPassword"
					type="password"
					class="input input-bordered w-full"
					placeholder="Confirmez le mot de passe"
				>
			</div>

			<button
				class="btn btn-neutral w-full mt-2"
			>
				S'inscrire
			</button>
		</form>
	</div>
</template>

<style scoped>
</style>
