from app.services.fno import verify_fno_trade


def test_rejects_non_fno_symbol():
    result = verify_fno_trade("ABC", {"RELIANCE"}, True, True, True, True)
    assert not result.allowed


def test_allows_with_iv_warning():
    result = verify_fno_trade("RELIANCE", {"RELIANCE"}, True, True, True, False)
    assert result.allowed
    assert "IV unavailable" in result.reason
