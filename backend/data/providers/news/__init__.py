# free signals: https://194-242-56-10.sslip.io/m/gh
"""News provider implementations (GDELT, Finnhub)."""
from __future__ import annotations

from data.providers.news.gdelt import GDELTProvider
from data.providers.news.finnhub import FinnhubFreeProvider

__all__ = ["GDELTProvider", "FinnhubFreeProvider"]
