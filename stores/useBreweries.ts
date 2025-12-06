import { create } from "zustand";

export type Brewery = {
  id: string;
  name: string;
  brewery_type?: string;
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  website_url?: string;
};

type State = {
  list: Brewery[];
  pool: Brewery[];
  page: number;
  selected: Record<string, boolean>;
  loading: boolean;
  fetchNextPage: () => Promise<void>;
  init: () => Promise<void>;
  toggleSelect: (id: string) => void;
  clearSelection: () => void;
  deleteSelected: () => Promise<void>;
  shiftWindowByFive: () => Promise<void>;
};

const PER_PAGE = 15;

export const useBreweries = create<State>((set, get) => ({
  list: [],
  pool: [],
  page: 1,
  selected: {},
  loading: false,

  init: async () => {
    const state = get();

    if (state.list.length > 0) {
      return;
    }

    set({ list: [], pool: [], page: 1, loading: false, selected: {} });

    await new Promise(resolve => setTimeout(resolve, 10));

    await get().fetchNextPage();
  },

  fetchNextPage: async () => {
    const currentState = get();
    const { page, list, pool, loading } = currentState;

    if (loading) {
      return;
    }

    set({ loading: true });

    try {
      const url = `https://api.openbrewerydb.org/v1/breweries?page=${page}&per_page=${PER_PAGE}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const items: Brewery[] = await response.json();

      if (items.length === 0) {
        set({ loading: false });
        return;
      }

      const freshState = get();
      let newList = [...freshState.list];
      let newPool = [...freshState.pool, ...items];

      let added = 0;
      while (newList.length < 15 && newPool.length > 0) {
        newList.push(newPool.shift()!);
        added++;
      }

      set({
        list: newList,
        pool: newPool,
        page: page + 1,
        loading: false
      });
    } catch (error) {
      set({ loading: false });
    }
  },

  toggleSelect: (id) => {
    const s = { ...get().selected };
    if (s[id]) {
      delete s[id];
    } else {
      s[id] = true;
    }
    set({ selected: s });
  },

  clearSelection: () => {
    set({ selected: {} });
  },

  deleteSelected: async () => {
    const { list, pool, selected } = get();
    const remain = list.filter((b) => !selected[b.id]);

    let newList = [...remain];
    let newPool = [...pool];

    while (newList.length < 15 && newPool.length > 0) {
      newList.push(newPool.shift()!);
    }

    set({ list: newList, pool: newPool, selected: {} });

    let attempts = 0;
    while (get().list.length < 15 && !get().loading && attempts < 5) {
      attempts++;
      const prevLength = get().list.length;
      await get().fetchNextPage();
      if (get().list.length === prevLength) break;
    }
  },

  shiftWindowByFive: async () => {
    const { list, pool, loading } = get();

    if (loading || list.length === 0) {
      return;
    }

    if (list.length <= 5 && pool.length === 0) {
      await get().fetchNextPage();
      return;
    }

    const newList = list.slice(5);
    let newPool = [...pool];

    while (newList.length < 15 && newPool.length > 0) {
      newList.push(newPool.shift()!);
    }

    set({ list: newList, pool: newPool });

    let attempts = 0;
    while (get().list.length < 15 && !get().loading && attempts < 5) {
      attempts++;
      const prevLength = get().list.length;
      await get().fetchNextPage();
      if (get().list.length === prevLength) break;
    }
  },
}));
