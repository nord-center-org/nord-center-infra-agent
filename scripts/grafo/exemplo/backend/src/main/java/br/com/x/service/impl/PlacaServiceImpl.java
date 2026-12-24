package br.com.x.service.impl;

@Service
public class PlacaServiceImpl implements PlacaService {

    private final PlacaRepository repository;

    @Override
    public List<Placa> listar(Long idObra) {
        return repository.listar(idObra);
    }

    @Override
    public Long inserir(Long idObra, PlacaForm form) {
        validar(form);
        return repository.inserir(idObra, form.idModelo());
    }

    private void validar(PlacaForm form) {
        if (form == null) throw new IllegalArgumentException("sem dados");
    }
}
