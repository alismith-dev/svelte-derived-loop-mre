export class State {
  state: number[] = $state([]);

  innerDerived: number[];

  constructor() {
    // Inner $derived that reads $state during construction.
    this.innerDerived = $derived(this.state);

    // The "bridge": synchronously read the inner $derived during construction.
    // Without experimental.async, Svelte does not wire this read into the outer
    // $derived's tracking; with the flag, it does causing the infinite loop.
    void this.innerDerived;

    $inspect(this.innerDerived);
  }

  load = async () => {
    await new Promise((r) => setTimeout(r, 1000));

    // Update $state, which dirties the $derived
    this.state = [1, 2, 3];
  };
}
