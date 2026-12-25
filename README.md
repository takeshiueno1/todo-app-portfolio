# TODO App

タスクを登録し、登録済みのタスクを一覧で確認できる個人制作のWebアプリです。Reactの画面からSpring BootのREST APIを呼び出し、MongoDBに保存します。画面を再読み込みしても、登録したタスクを確認できます。

## 構成

| ディレクトリ | 役割 | 技術 |
| --- | --- | --- |
| [`frontend/`](frontend/) | 入力フォーム、タスク一覧、API呼び出し | React、TypeScript、Vite |
| [`backend/`](backend/) | REST API、タスクの保存・取得 | Java 21、Spring Boot、Spring Data MongoDB |

バックエンドはController、Service、Repositoryに分け、HTTPリクエストの受け付け、登録処理、データアクセスをそれぞれ担当します。

## ローカルで試す

JDK 21以上、Node.js 24、MongoDBが必要です。MongoDBを `localhost:27017` で起動してから、次の手順を実行します。データベース名は `todo_db` です。

```bash
git clone https://github.com/takeshiueno1/todo-app-portfolio.git
cd todo-app-portfolio
```

ターミナル1でバックエンドを起動します。

```bash
cd backend
./mvnw spring-boot:run
```

Windows PowerShellでは `./mvnw` の代わりに `.\mvnw.cmd` を使います。APIは `http://localhost:8080` で動作します。

別のターミナルでリポジトリのルートからフロントエンドを起動します。

```bash
cd frontend
npm ci
npm run dev
```

ブラウザーで `http://localhost:5173` を開き、タスクを登録します。一覧に追加されたことを確認し、ページを再読み込みすると、保存したタスクが再表示されます。

## API

| メソッド | パス | 内容 |
| --- | --- | --- |
| `GET` | `/api/todos` | タスク一覧を取得 |
| `POST` | `/api/todos` | タスクを登録。送信例は `{"title":"READMEを確認する","completed":false}` |

このアプリはローカルでの実行を想定しています。APIは `127.0.0.1` にバインドし、ユーザー認証はありません。

## 検証コマンド

- フロントエンドの `frontend/` で `npm run lint` と `npm run build`
- バックエンドの `backend/` で `./mvnw test`（Windowsでは `.\mvnw.cmd test`）
