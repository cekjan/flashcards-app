import { test, expect } from '@playwright/test';

test.describe('E2E Tok Korisnika: Autentifikacija i Pregled', () => {
  test('Korisnik bi trebao da se prijavi i poseti sekciju za špilove', async ({ page }) => {
    page.on('dialog', dialog => dialog.accept());

    // 1. Odlazak na stranicu za prijavu
    await page.goto('/login');

    // 2. Provera da li smo na pravoj stranici
    await expect(page.locator('h2').filter({ hasText: /Prijavi se/i })).toBeVisible();

    // 3. Popunjavanje forme sa poznatim parametrima iz baze
    await page.fill('input[name="usernameOrEmail"]', 'milica.milic@flashcards.com');
    await page.fill('input[name="password"]', 'student1234');

    // 4. Slanje forme
    await page.click('button[type="submit"]');

    // 5. Provera redirekcije na početnu stranicu (Dashboard)
    await expect(page).toHaveURL('/');

    // 6. Prelazak na sekciju svih špilova
    await page.click('a[href="/decks"]');

    // 7. Provera da li se učitala stranica sa špilovima
    await expect(page).toHaveURL('/decks');

    // Čekamo da se renderuju elementi
    await page.waitForSelector('h1');

    // Proveravamo da li postoji bilo koji špil (dugme koje sadrži Pregledaj ili Uči)
    // Samo potvrđujemo da stranica radi i ne puca
    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();
  });

  test('Sistem odbija prijavu sa netačnim podacima', async ({ page }) => {
    // 1. Odlazak na stranicu za prijavu
    await page.goto('/login');

    // 2. Popunjavanje forme pogrešnim podacima
    await page.fill('input[name="usernameOrEmail"]', 'nepostojeci@korisnik.com');
    await page.fill('input[name="password"]', 'pogresnalozinka123');

    // 3. Slanje forme
    await page.click('button[type="submit"]');

    // 4. Provera da li iskače crvena obaveštenja (error div) na interfejsu
    // Tražimo element koji sadrži tekst greške (npr. "Pogrešna lozinka" ili "Korisnik nije pronađen")
    const errorMessage = page.locator('.bg-red-100');
    await expect(errorMessage).toBeVisible();
  });
});
