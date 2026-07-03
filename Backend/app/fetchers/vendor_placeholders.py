from __future__ import annotations

from app.fetchers.base import MarketDataFetcher, unavailable
from app.models.data_point import MarketDataPoint


class VendorPlaceholderFetcher(MarketDataFetcher):
    """Explicit placeholder fetcher.

    Replace each field with a vendor-backed implementation. Until configured,
    every field is unavailable rather than estimated.
    """

    source = "vendor_not_configured"

    async def fetch(self) -> dict[str, MarketDataPoint]:
        fields = {
            "nifty_close": ("points", "NSE"),
            "bank_nifty_close": ("points", "NSE"),
            "sensex_close": ("points", "BSE"),
            "midcap_index_close": ("points", "NSE"),
            "smallcap_index_close": ("points", "NSE"),
            "india_vix": ("points", "NSE"),
            "market_breadth": ("advances_declines", "NSE"),
            "gift_nifty": ("points", "GIFT_NIFTY_VENDOR"),
            "fii_dii_cash_flows": ("INR crore", "NSDL/NSE"),
            "fii_index_futures": ("contracts", "NSE"),
            "fii_index_options": ("contracts", "NSE"),
            "fii_stock_futures": ("contracts", "NSE"),
            "stock_futures_oi": ("contracts", "NSE"),
            "option_chain_data": ("json", "NSE"),
            "iv_data": ("percent", "NSE"),
            "sector_index_performance": ("percent", "NSE"),
            "global_indices": ("json", "market_data_vendor"),
            "commodities": ("json", "commodity_vendor"),
            "currency": ("json", "currency_vendor"),
            "bond_yields": ("percent", "rates_vendor"),
            "market_moving_news": ("json", "news_vendor"),
            "previous_recommendations": ("json", "database"),
            "fno_universe": ("symbols", "NSE"),
        }
        return {
            key: unavailable(unit, source, "Configure a reliable API/vendor fetcher for this field.")
            for key, (unit, source) in fields.items()
        }
