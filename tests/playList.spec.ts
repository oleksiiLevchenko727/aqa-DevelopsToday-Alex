import { Page, test, expect,  } from '@playwright/test';
import { duration } from '../fixtures/expectedSongs.ts';
import { PlaylistPage } from '../page-objects/playlistFunctionality.page.ts';


let page: Page; 

test.beforeEach(async ({ browser }) => {
    const context = await browser.newContext();
    page = await context.newPage(); 
    const response = await page.goto('/');
    expect(response?.ok()).toBeTruthy(); 
});

test('[TC-001] Should check the search input work', async ({  }) => {
    const NavigationMenu = new PlaylistPage(page);
    console.log('The search input functionality is being tested...');
    await NavigationMenu.checkWorkOfSearchInput();
});

test('[TC-002] Should add a track to the playlist and verify its presence.', 
    async ({ }) => { const playlistPage = new PlaylistPage(page);
    await playlistPage.addAllTracks();
    await playlistPage.tracksWithVerification();
})

test('[TC-003] Should verify total duration of the playlist in seconds.',
    async ({ }) => { const playlistPage = new PlaylistPage(page);
    await playlistPage.addAllTracks(); 
    await playlistPage.totalDurationVerification();
    await expect(playlistPage.playlistDuraton).toHaveText(duration.totalDuration.toString());
});

