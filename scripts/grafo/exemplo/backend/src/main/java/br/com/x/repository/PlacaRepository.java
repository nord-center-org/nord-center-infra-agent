package br.com.x.repository;

public interface PlacaRepository {
    List<Placa> listar(Long idObra);
    Long inserir(Long idObra, Long idModelo);
}
