<script setup lang='ts'>
import { authClient } from "@@/server/lib/auth-client";

const authStore = useAuthStore();
</script>

<template>
	<div
		v-if="!authStore.loading"
		class="navbar bg-base-100 shadow-sm"
	>
		<div class="flex-1">
			<a class="btn btn-ghost text-xl">Nuxt Blog</a>
		</div>
		<div class="flex-none">
			<div
				v-if="authStore.successMessage"
				class="toast toast-top toast-end mt-19"
			>
				<div class="alert alert-success">
					<span>{{ authStore.successMessage }}</span>
				</div>
			</div>
			<ul class="menu menu-horizontal px-1">
				<li v-if="!authStore.user">
					<nuxt-link
						class="btn btn-ghost"
						to="/connexion"
					>Connexion</nuxt-link>
				</li>
				<li v-if="!authStore.user">
					<nuxt-link
						class="btn btn-ghost"
						to="/inscription"
					>Inscription</nuxt-link>
				</li>
			</ul>
			<div
				v-if="authStore.user"
				class="dropdown dropdown-end"
			>
				<div
					tabindex="0"
					role="button"
					class="btn btn-ghost btn-circle avatar"
				>
					<div class="w-10 rounded-full">
						<img
							alt="Tailwind CSS Navbar component"
							src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
						>
					</div>
				</div>
				<ul
					tabindex="0"
					class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
				>
					<li>
						<nuxt-link to="/profile">Mon Profil</nuxt-link>
					</li>
					<li>
						<nuxt-link
							v-if="authStore.user?.role === 'admin'"
							to="/createArticle"
						>Créer un article</nuxt-link>
					</li>
					<li><a @click="authClient.signOut()">Deconnexion</a></li>
				</ul>
			</div>
		</div>
	</div>
</template>

<style scoped>
</style>
