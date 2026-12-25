
const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");

const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");

const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");

// Excel
const ExcelJS = require("exceljs");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

module.exports = defineConfig({

 

  reporter: "mochawesome",

  reporterOptions: {
    reportDir: "cypress/reports/json",
    reportFilename: "[name]",
    overwrite: false,
    html: false,
    json: true,
    timestamp: "mmddyyyy_HHMMss",
  },

  expose: {
    tags: process.env.TAGS || "",
  },

  e2e: {

    specPattern: "cypress/E2E/features/*.feature",

    supportFile: "cypress/support/e2e.js",

    screenshotOnRunFailure: true,

    video: false,

    taskTimeout: 300000,

    async setupNodeEvents(on, config) {

      // CUCUMBER
      await addCucumberPreprocessorPlugin(on, config);

      // ESBUILD
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      

      on("task", {

        saveExcel: async (breeds) => {

          const workbook = new ExcelJS.Workbook();

          const sheet = workbook.addWorksheet("Dog Breeds");

          sheet.columns = [
            { header: "ID", key: "id", width: 38 },
            { header: "Breed Name", key: "name", width: 25 },
            { header: "Description", key: "description", width: 50 },
            { header: "Life", key: "life", width: 18 },
            { header: "Male Weight", key: "maleWeight", width: 18 },
            { header: "Female Weight", key: "femaleWeight", width: 18 },
            { header: "Max Weight", key: "maxWeight", width: 15 },
            { header: "Origin", key: "origin", width: 20 },
            { header: "Coat", key: "coat", width: 18 },
            { header: "Hypoallergenic", key: "hypoallergenic", width: 18 },
            { header: "Image URL", key: "imageUrl", width: 45 },
            { header: "Author", key: "author", width: 25 },
            { header: "License", key: "license", width: 20 },
            { header: "Photo", key: "photo", width: 18 }
          ];

          const outputFolder = path.join(
            __dirname,
            "cypress",
            "downloads"
          );

          fs.mkdirSync(outputFolder, { recursive: true });

          for (const breed of breeds) {

            const row = sheet.addRow(breed);

            row.height = 65;

            if (breed.imageUrl) {

              try {

                const response = await fetch(breed.imageUrl);

                if (!response.ok) {
                  continue;
                }

                const buffer = Buffer.from(
                  await response.arrayBuffer()
                );

                const pngBuffer = await sharp(buffer)
                  .resize(120, 80, { fit: "inside" })
                  .png()
                  .toBuffer();

                const imageId = workbook.addImage({
                  buffer: pngBuffer,
                  extension: "png"
                });

                sheet.addImage(imageId, {
                  tl: {
                    col: 13,
                    row: row.number - 1
                  },
                  ext: {
                    width: 90,
                    height: 60
                  }
                });

              } catch (error) {

                console.log(
                  "Image not available: " + breed.name
                );

              }
            }
          }

          const filePath = path.join(
            outputFolder,
            "Dog_Breeds.xlsx"
          );

          await workbook.xlsx.writeFile(filePath);

          return {
            message: "Excel file created successfully",
            total: breeds.length
          };

        }

      });

      return config;
    },
  },
});
