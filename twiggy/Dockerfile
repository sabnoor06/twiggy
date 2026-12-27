FROM python:3.12-slim
WORKDIR /app
COPY . .
ENV PYTHONUNBUFFERED=1 PORT=8000 DB=/data/twiggy.db
EXPOSE 8000
CMD ["python", "app.py"]
