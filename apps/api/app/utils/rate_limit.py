from collections import defaultdict, deque
from time import monotonic


class InMemoryRateLimiter:
    def __init__(self, limit: int, window_seconds: int) -> None:
        self.limit = limit
        self.window_seconds = window_seconds
        self._requests: dict[str, deque[float]] = defaultdict(deque)

    def allow(self, key: str) -> bool:
        now = monotonic()
        window_start = now - self.window_seconds
        requests = self._requests[key]

        while requests and requests[0] < window_start:
            requests.popleft()

        if len(requests) >= self.limit:
            return False

        requests.append(now)
        return True
