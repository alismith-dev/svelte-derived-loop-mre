# Minimal reproducible example: Svelte derived loop bug

## Set up

1. `npm i`
2. `npm run dev`
3. Open the URL printed in the console

## Description

Look in `vite.config.ts`: the `compilerOptions.experimental.async` flag should be enabled.

Observe the following:

1. Count of innerDerived array items: 0 - which shouldn't be correct, it should be 3
2. In the Dev Tools console there is an infinitely looping log

Now disable the `compilerOptions.experimental.async` flag and restart the dev server. Observe that the count is correct and there is no infinite looping bug.
