const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function convertToPdf() {
    console.log('Запуск конвертации...');
    
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    const htmlPath = path.join(__dirname, 'presentation.html');
    const pdfPath = path.join(__dirname, 'presentation.pdf');
    
    console.log('Загрузка HTML...');
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
    
    console.log('Генерация PDF...');
    await page.pdf({
        path: pdfPath,
        format: 'A4',
        landscape: true,
        printBackground: true,
        margin: { top: '0', bottom: '0', left: '0', right: '0' }
    });
    
    await browser.close();
    
    const stats = fs.statSync(pdfPath);
    console.log(`PDF сохранён: ${pdfPath}`);
    console.log(`Размер файла: ${(stats.size / 1024 / 1024).toFixed(2)} МБ`);
}

convertToPdf().catch(console.error);
