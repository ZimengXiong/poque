FROM gcc:15-bookworm AS evaluator-build
WORKDIR /src
COPY evaluator.c ./
RUN gcc -O3 -static -Wall -Wextra -o evaluator evaluator.c

FROM python:3.13-slim
WORKDIR /app
COPY --chown=1000:1000 API.md game.py main.py ./
COPY --from=evaluator-build --chown=1000:1000 /src/evaluator ./evaluator
USER 1000:1000
EXPOSE 8765
CMD ["python", "main.py"]

