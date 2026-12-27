package br.com.x.service;

public interface PlacaService {
    List<Placa> listar(Long idObra);
    Long inserir(Long idObra, PlacaForm form);
    int versao(Long id);
}
