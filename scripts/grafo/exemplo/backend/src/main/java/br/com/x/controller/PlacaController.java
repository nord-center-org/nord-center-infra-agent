package br.com.x.controller;

@RestController
@RequestMapping("/api/v1/nord-tool/placas")
public class PlacaController {

    private final PlacaService service;

    /** Lista as placas da obra. */
    @GetMapping("/obras/{idObra}")
    public ResponseEntity<?> listar(@PathVariable Long idObra) {
        return ok(service.listar(idObra));
    }

    @GetMapping("/{id}/versao")
    public ResponseEntity<?> versao(@PathVariable Long id) { return ok(service.versao(id)); }

    @org.springframework.web.bind.annotation.PostMapping(value = "/obras/{idObra}",
            consumes = "application/json")
    public ResponseEntity<?> inserir(@PathVariable Long idObra,
                                     @RequestBody PlacaForm form) {
        return ok(service.inserir(idObra, form));
    }
}
