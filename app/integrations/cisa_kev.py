import datetime
import re
import threading
import time
from functools import lru_cache

import requests


CATALOG_URL = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'
CATALOG_PAGE = 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog'
_cache_lock = threading.Lock()


@lru_cache(maxsize=1)
def _load_catalog(_cache_period):
    response = requests.get(CATALOG_URL, timeout=15)
    response.raise_for_status()
    catalog = response.json()
    if not isinstance(catalog, dict) or not isinstance(catalog.get('vulnerabilities'), list):
        raise ValueError('Invalid CISA catalog')

    updated_at = catalog.get('dateReleased')
    if not isinstance(updated_at, str) or not updated_at:
        raise ValueError('Missing CISA catalog release date')

    entries = []
    for item in catalog['vulnerabilities']:
        if not isinstance(item, dict):
            raise ValueError('Invalid CISA catalog entry')
        cve = item.get('cveID')
        title = item.get('vulnerabilityName')
        date_added = item.get('dateAdded')
        if (
            not isinstance(cve, str)
            or not re.fullmatch(r'CVE-\d{4}-\d{4,}', cve)
            or not isinstance(title, str)
            or not title.strip()
            or not isinstance(date_added, str)
        ):
            raise ValueError('Invalid CISA catalog entry')
        datetime.date.fromisoformat(date_added)
        entries.append({'id': cve, 'title': title.strip(), 'date_added': date_added})

    entries.sort(key=lambda entry: (entry['date_added'], entry['id']), reverse=True)
    return {
        'source': 'CISA Known Exploited Vulnerabilities Catalog',
        'source_url': CATALOG_PAGE,
        'updated_at': updated_at,
        'entries': entries[:5],
    }


def get_public_kev_feed():
    with _cache_lock:
        return _load_catalog(int(time.monotonic() // 900))
