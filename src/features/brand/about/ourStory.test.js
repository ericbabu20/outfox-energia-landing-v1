import assert from "node:assert/strict";
import { test } from "node:test";
import { comingSoonLabel, ourStoryMilestones } from "../../../lib/i18n/ourStory.js";
import { storyIcons } from "./storyIcons.js";

test("every milestone has both languages, its own id and an icon that exists", () => {
  for (const item of ourStoryMilestones) {
    for (const locale of ["es", "en"]) {
      assert.ok(item.year[locale] && item.title[locale] && item.text[locale], `${item.id} ${locale}`);
    }
    assert.ok(storyIcons[item.icon], `${item.id}: unknown icon "${item.icon}"`);
  }
  assert.equal(new Set(ourStoryMilestones.map((item) => item.id)).size, ourStoryMilestones.length);
  assert.ok(comingSoonLabel.es && comingSoonLabel.en);
});
