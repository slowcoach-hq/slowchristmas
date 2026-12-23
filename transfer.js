'use strict';
const account = document.getElementById('account');
const copyButton = document.getElementById('copy');
const notice = document.getElementById('status');
const digits = account.textContent.replace(/\D/g, '');
copyButton.addEventListener('click', async () => {
  if (!/^\d{13}$/.test(digits)) {
    notice.textContent = '접수대에서 계좌번호를 확인해 주세요.';
    return;
  }
  try {
    await navigator.clipboard.writeText(digits);
    copyButton.textContent = '계좌번호 복사 완료';
    notice.textContent = '은행 앱에서 우리은행을 고르고\n붙여 넣은 뒤 5,000원을 보내 주세요.';
  } catch {
    copyButton.textContent = '다시 복사하기';
    account.textContent = digits;
    notice.textContent = '위 계좌번호를 길게 눌러 복사하거나\n은행 앱에 직접 입력해 주세요.';
  }
});
