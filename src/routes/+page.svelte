<script>
  import { State } from "./state.svelte";

  // BUG: creating the instance inside $derived makes the inner $derived's
  // read of `this.items` a dependency of this outer $derived. Mutating
  // `this.items` in load() recreates the instance -> effect re-runs ->
  // load() -> infinite loop.
  //
  // Requires compilerOptions.experimental.async = true (as in the real
  // bug). The simplified direct-read bridge here may loop without the flag;
  // the real bug only loops with the flag due to Proxy-indirection tracking.
  const outerDerived = $derived(new State());

  $effect(() => {
    void outerDerived.load();
  });
</script>

<p>Count of innerDerived array items: {outerDerived.innerDerived.length}</p>
