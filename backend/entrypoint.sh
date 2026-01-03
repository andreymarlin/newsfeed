#!/bin/sh
echo "Ожидание PostgreSQL..."
until pg_isready -h db -p 5432 -U newsuser; do
    sleep 1
done
echo "PostgreSQL запущен."

exec "$@"