import { resolveSpintax } from '../backend/src/warmup/spintax';

const template = '{Hey|Hi|{Yo|Sup}} {bro|man}, {what\'s up?|how are you?|{everything good|all good}?}';

console.log(`Template: ${template}\n`);
console.log('--- 20 random variations ---');

let hasUnresolved = false;
for (let i = 1; i <= 20; i++) {
    const result = resolveSpintax(template);
    console.log(`  ${i.toString().padStart(2)}: ${result}`);
    if (result.includes('{') || result.includes('}')) {
        hasUnresolved = true;
    }
}

console.log('');
if (hasUnresolved) {
    console.error('❌ FAIL: Some outputs contain unresolved braces!');
    process.exit(1);
} else {
    console.log('✅ PASS: All outputs fully resolved.');
}
