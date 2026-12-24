import { placaService } from "@/react-app/services/PlacaService";

export default function Placas() {
  const carregar = () => placaService.listar(1);
  return <button onClick={() => placaService.inserir(1, { idModelo: 2 })}>{String(carregar)}</button>;
}
