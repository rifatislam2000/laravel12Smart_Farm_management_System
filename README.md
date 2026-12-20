# Smart Farm Management System

A Laravel 12 web application foundation for a smart farm management system. The repository currently contains the Laravel starter application, a SQLite-ready database configuration, and Vite/Tailwind assets. Farm management modules can be developed on top of this setup.

## Technology Stack

- Laravel 12
- PHP 8.2+
- Vite 7
- Tailwind CSS 4
- SQLite, MySQL, or PostgreSQL
- PHPUnit 11

## Project Structure

- `app/` — application models, controllers, and providers
- `routes/` — HTTP route definitions
- `resources/` — Blade templates, CSS, and JavaScript
- `database/` — migrations, factories, and seeders
- `public/` — public assets and the application entry point
- `tests/` — automated tests

## Requirements

- PHP 8.2 or newer
- Composer
- Node.js and npm
- SQLite, MySQL, or PostgreSQL

## Installation

Clone the repository and enter the project directory:

```bash
git clone <repository-url>
cd laravel12Smart_Farm_management_System
```

Install PHP and JavaScript dependencies:

```bash
composer install
npm install
```

Create the environment file:

```bash
copy .env.example .env
```

Generate the Laravel application key:

```bash
php artisan key:generate
```

The default `.env.example` is configured for SQLite. Create the SQLite database file if it does not exist:

```bash
type nul > database\database.sqlite
```

Run database migrations:

```bash
php artisan migrate
```

Seed the development database with the default test user:

```bash
php artisan db:seed
```

Build frontend assets:

```bash
npm run build
```

## Running the Application

Start the Laravel development server:

```bash
php artisan serve
```

The application will be available at `http://127.0.0.1:8000`.

For the full Laravel and Vite development environment, use:

```bash
composer run dev
```

## Testing

Run the test suite with:

```bash
php artisan test
```

Or:

```bash
composer test
```

## Development Status

This repository is an initial Laravel 12 implementation. The system proposal is included as:

`Smart_Farm_Management_System_Final_Proposal (2).pdf`

Feature modules, database models, routes, controllers, and dashboard interfaces should be implemented according to that proposal.

## Contributing

1. Create a branch for your change.
2. Add or update relevant tests.
3. Run the test suite and formatter.
4. Submit a pull request with a clear description.

## License

This project is built with Laravel, which is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
