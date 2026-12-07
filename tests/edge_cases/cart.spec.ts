import {test} from "@playwright/test";

test.describe('Edge cases for the shopping cart', () => {

    test('Double clicking "Finish" button does not duplicate the order',
        async ({ page }) => {

            // Arrange

            // Act

            // Assert
        });

    test('Back button from "Checkout: Complete!" then Finish again does not duplicate order',
        async ({ page }) => {

            // Arrange

            // Act

            // Assert
        });

        test('Finish order from stale tab',
        async ({ page }) => {

            // Arrange

            // Act

            // Assert
        });

});
