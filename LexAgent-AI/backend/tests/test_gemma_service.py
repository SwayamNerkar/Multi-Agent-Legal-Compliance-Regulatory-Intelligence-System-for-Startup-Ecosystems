from app.services.gemma_service import parse_model_output


def test_parse_model_output_supports_json_code_block() -> None:
    raw = '''```json
{"summary": "A short summary", "document_type": "Contract", "legal_risks": ["Missing indemnity"], "compliance_gaps": ["No signature"], "recommended_actions": ["Add signature"]}
```'''

    payload = parse_model_output(raw)

    assert payload["summary"] == "A short summary"
    assert payload["document_type"] == "Contract"
    assert payload["legal_risks"] == ["Missing indemnity"]
    assert payload["compliance_gaps"] == ["No signature"]
    assert payload["recommended_actions"] == ["Add signature"]
