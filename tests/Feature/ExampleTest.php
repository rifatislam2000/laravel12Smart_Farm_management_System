<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Home'));
    }

    public function test_legacy_home_url_redirects_to_the_root_homepage(): void
    {
        $this->get('/home')->assertRedirect('/');
    }

    public function test_public_pages_render_the_expected_inertia_components(): void
    {
        $pages = [
            '/about' => 'Public/About',
            '/features' => 'Public/Features',
            '/services' => 'Public/Services',
            '/pricing' => 'Public/Pricing',
            '/contact' => 'Public/Contact',
            '/farm-solutions' => 'Public/FarmSolutions',
        ];

        foreach ($pages as $url => $component) {
            $this->get($url)
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component($component));
        }
    }

    public function test_login_page_renders_the_expected_inertia_component(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Auth/Login'));
    }

    public function test_admin_dashboard_returns_the_expected_inertia_page(): void
    {
        $response = $this->get(route('admin.dashboard'));

        $response->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->where('totalAnimals', 128)
                ->where('todayMilk', 245)
                ->where('totalEmployees', 12)
                ->where('monthlyProfit', 78500));
    }
}
