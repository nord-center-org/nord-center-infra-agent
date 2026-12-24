package br.com.x.repository.impl;

@Repository
public class PlacaRepositoryImpl implements PlacaRepository {

    private final NamedParameterJdbcTemplate jdbc;
    private final String qInserir;

    public PlacaRepositoryImpl(NamedParameterJdbcTemplate jdbc, SqlQueries queries) {
        this.jdbc = jdbc;
        queries.exigir("SPS.PLACA.LISTAR");
        this.qInserir = queries.get("SPI.PLACA.INSERIR");
    }

    @Override
    public List<Placa> listar(Long idObra) {
        // "SPD.NAO.EXISTE" num comentário não conta.
        return jdbc.query(q("SPS.PLACA.LISTAR"), new MapSqlParameterSource("idObra", idObra), MAPA);
    }

    @Override
    public Long inserir(Long idObra, Long idModelo) {
        return jdbc.queryForObject(qInserir, new MapSqlParameterSource("idObra", idObra)
                .addValue("idModelo", idModelo), Long.class);
    }
}
