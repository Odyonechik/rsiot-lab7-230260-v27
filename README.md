# Рабочий GitOps-репозиторий — вариант 27

Это содержимое отдельного публичного GitHub-репозитория. Скопируйте его в корень нового репозитория и отправьте в `main`.

Структура:
- `app/` — исходный код и Dockerfile приложения alerts.
- `infra/` — Deployment и Service, за которыми следит Argo CD.
- `.github/workflows/ci.yml` — тесты, сборка, публикация в GHCR и автоматический bump SHA-тега.

Перед первым push проверьте:
- GitHub owner должен соответствовать `Odyonechik` (workflow сам формирует lowercase GHCR namespace).
- Имя репозитория должно быть публичным, чтобы Argo CD мог читать `infra/`.
- В `task_07/src/argocd/application.yaml` должен стоять точный URL этого репозитория.

Workflow запускается только при изменениях в `app/**`. Коммит бота меняет `infra/deployment.yaml`, поэтому повторный запуск не образует цикл.
