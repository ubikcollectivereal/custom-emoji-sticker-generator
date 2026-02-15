document.addEventListener('DOMContentLoaded', () => {
    const ideaInput = document.getElementById('ideaInput');
    const generateBtn = document.getElementById('generateBtn');
    const resultContainer = document.getElementById('resultContainer');

    generateBtn.addEventListener('click', () => {
        const idea = ideaInput.value.trim();
        if (idea) {
            generateEmojiSticker(idea);
        } else {
            alert('아이디어를 입력해주세요!');
        }
    });

    function generateEmojiSticker(idea) {
        // 이 부분은 AI 모델 호출 로직이 들어갈 곳입니다.
        // 현재는 더미 데이터를 사용하여 시뮬레이션합니다.
        console.log(`Generating emoji/sticker for: ${idea}`);

        // 더미 데이터
        const dummyEmojis = [
            '😀', '🤩', '👍', '🚀', '🌟',
            '🌈', '💡', '🤖', '🐱', '🐶'
        ];
        const randomEmoji = dummyEmojis[Math.floor(Math.random() * dummyEmojis.length)];

        const newResultItem = document.createElement('div');
        newResultItem.classList.add('result-item');
        newResultItem.textContent = randomEmoji;
        
        resultContainer.prepend(newResultItem); // 최신 생성물이 위에 오도록

        // 5개 초과 시 가장 오래된 것 제거
        while (resultContainer.children.length > 5) {
            resultContainer.removeChild(resultContainer.lastChild);
        }

        ideaInput.value = ''; // 입력 필드 초기화
    }
});
