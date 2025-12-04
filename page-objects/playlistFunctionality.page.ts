import { Page, Locator, expect } from "@playwright/test";

import { tracks } from '../fixtures/expectedSongs.ts';

class PlaylistPage {
    readonly page: Page;

    readonly searchField: Locator; 
    readonly trackList: Locator;
    readonly summerBreeze: Locator;
    readonly autumnLeaves: Locator;
    readonly winterWinds: Locator;
    readonly springDance: Locator;
    readonly rainyMood: Locator;
    readonly addTrackBtn: Locator;
    readonly playlistDuraton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchField = page.locator('input[type="text"]');
        this.trackList = page.locator('#tracklist');
        this.summerBreeze = page.getByRole('button', { name: 'Summer Breeze' });
        this.autumnLeaves = page.getByRole('button', { name: 'Autumn Leaves' });
        this.winterWinds = page.getByRole('button', { name: 'Winter Winds' });
        this.springDance = page.getByRole('button', { name: 'Spring Dance' });
        this.rainyMood = page.getByRole('button', { name: 'Rainy Mood' });
        this.addTrackBtn = page.locator('button[type="button"]');
        this.playlistDuraton = page.locator('#playlist-duration')
    }

    async checkWorkOfSearchInput() {
    await expect(this.searchField).toBeVisible();
    await expect(this.trackList).toBeVisible();

    const tracksList = [
        tracks.firstTrack,
        tracks.secondTrack,
        tracks.thirdTrack,
        tracks.fourthTrack,
        tracks.fifthTrack
    ];

    for (const track of tracksList) {
        await this.searchField.fill('');
        await this.searchField.fill(track);
        const resultItem = this.trackList.locator(`text=${track}`);
        await expect(resultItem).toBeVisible();
    }
}


async addAllTracks(){
        const buttons = this.addTrackBtn;
        const buttonCount = await buttons.count();

        for (let i = 0; i < buttonCount; i++) {
            const button = buttons.nth(i);
            await button.click();
        }
}

  async tracksWithVerification() {
        const allTrackNames = [
            'Summer Breeze',
            'Autumn Leaves',
            'Winter Winds',
            'Spring Dance',
            'Rainy Mood'
        ];
        
        for (const trackName of allTrackNames) {
            const addedTrackInPlaylist = this.page.locator(`text=${trackName}`).nth(1); 
            await expect(addedTrackInPlaylist).toBeVisible();
        }

    }

    async totalDurationVerification() {
    await expect(this.playlistDuraton).toBeVisible();
        
    const durationText = await this.playlistDuraton.textContent();
        
        if (!durationText) {
            throw new Error("Can not take the general duration");
        }
        
        const duration = parseInt(durationText.trim(), 10);
        return duration;
    }
    }


export { PlaylistPage }