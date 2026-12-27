CREATE TABLE IF NOT EXISTS placa_modelo (id_modelo BIGSERIAL PRIMARY KEY);
CREATE TABLE IF NOT EXISTS placa (
  id_placa BIGSERIAL PRIMARY KEY,
  id_modelo BIGINT REFERENCES placa_modelo (id_modelo)
);
