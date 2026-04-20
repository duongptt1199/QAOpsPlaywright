const ExcelJs = require('exceljs')

async function WriteExcelTest(searchText, replaceText, change, filePath) {//search text và file path sẽ được khai báo ở WriteExcelTest("Apple","C:/Users/SunnyPham/Downloads/exceltestjs.xlsx");
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('Sheet1')
    const output = await readExcel(worksheet, searchText, change);

    const cell = worksheet.getCell(output.row, output.column);
    cell.value = replaceText;//thay giá trị appple ->iphone trong file excel => dùng write file
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText, change) {
    let output = { row: -1, column: -1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, columnNumber) => {
            //console.log(cell.value);
            if (cell.value === searchText) {
                // console.log(rowNumber)
                // consol.log(columnNumber)
                output.row = rowNumber;
                output.column = columnNumber;

            }

        })
    })
 return output;
}
//update price apple to 350
//WriteExcelTest("Apple", "350",{rowChange:0, colChange:2} ,"C:/Users/SunnyPham/Downloads/exceltestjs.xlsx");

test('Upload download excel validation', async({page})=>
{
await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html')
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  WriteExcelTest("Apple", "350",{rowChange:0, colChange:2} ,"C:/Users/SunnyPham/Downloads/exceltestjs.xlsx");
  await page.locator('#fileinput').click();
  await page.locator('fileinput').setInputFiles('C:/Users/SunnyPham/Downloads/exceltestjs.xlsx')


})