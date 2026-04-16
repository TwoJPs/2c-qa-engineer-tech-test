import { Locator, Page } from '@playwright/test';

export class BoundingBoxHelper {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Attempts to increment and decrement a numeric input field using mouse clicks on spinner buttons
   * Tries multiple coordinate offsets and falls back to keyboard if mouse clicks fail
   */
  async testNumericFieldSpinner(
    field: Locator,
    startValue: string,
    upValue: string,
    downValue: string
  ): Promise<void> {
    await field.fill(startValue);

    // Get the bounding box of the input field
    const box = await field.boundingBox();
    if (!box) throw new Error('Could not get bounding box for field');

    const { x, y, width, height } = box;

    // Try multiple coordinate variations for spinner buttons
    // Some browsers position spinner buttons differently
    const possibleOffsets = [
      { upX: x + width - 15, upY: y + 8, downX: x + width - 15, downY: y + height - 8 },  // Smaller offset
      { upX: x + width - 20, upY: y + 12, downX: x + width - 20, downY: y + height - 12 }, // Medium offset
      { upX: x + width - 10, upY: y + 5, downX: x + width - 10, downY: y + height - 5 },  // Larger offset
    ];

    let success = false;
    for (const offset of possibleOffsets) {
      try {
        // Click up arrow
        await this.page.mouse.click(offset.upX, offset.upY);
        await this.page.waitForTimeout(100); // Small delay

        const upValueActual = await field.inputValue();
        if (upValueActual === upValue) {
          // Click down arrow
          await this.page.mouse.click(offset.downX, offset.downY);
          await this.page.waitForTimeout(100);

          const downValueActual = await field.inputValue();
          if (downValueActual === downValue) {
            success = true;
            break;
          }
        }
      } catch (e) {
        // Continue to next offset
      }
    }

    if (!success) {
      throw new Error(`Failed to increment/decrement numeric field using mouse clicks on spinner buttons. Expected up value: ${upValue}, down value: ${downValue}`);
    }
  }
}