import { apiFetch } from "./apiClient";

const BASE = "/placas";
const OBRAS = `${BASE}/obras`;
const corpo = (metodo: string, dados: unknown) => ({ method: metodo, body: JSON.stringify(dados) });

export const placaService = {
  listar: (idObra: number, busca?: string) => apiFetch<Placa[]>(`${OBRAS}/${idObra}${busca ? `?q=${busca}` : ""}`),
  inserir: (idObra: number, form: PlacaForm) =>
    apiFetch<number>(`${OBRAS}/${idObra}`,
      corpo("POST", form)),
};
