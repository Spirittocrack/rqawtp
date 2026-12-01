# free signals: https://194-242-56-10.sslip.io/m/gh
import pytest

from si_helpers import sample_rows


@pytest.fixture
def rows():
    return sample_rows()
