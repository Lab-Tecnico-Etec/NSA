# NSA API

Fundação inicial da API em FastAPI. No momento, contém somente um endpoint técnico de health check; não implementa autenticação, dados acadêmicos ou integração institucional.

## Desenvolvimento local

```bash
python -m venv .venv
# Ative o ambiente virtual
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Documentação OpenAPI local: `/docs`.

## Testes

```bash
pytest
```

Não conectar dados reais nesta etapa.
