import { createRef, useEffect, useRef, useState } from 'react';
import { findLastIndex } from 'lodash';
import ReactGA from 'react-ga4';
import { useNavigate } from 'react-router-dom';

import { debounce } from 'src/utils/debounce';

import Bubble from 'src/components/Bubble/Bubble';
import Layout from 'src/components/Layout/Layout';

import { ReactComponent as IconFacts } from 'src/assets/images/icon-facts.svg';
import Slide1Arrow from 'src/assets/images/timeline/slide1-arrow.png';
import Slide1ChupaHead from 'src/assets/images/timeline/slide1-chupa.png';
import Slide1Frame from 'src/assets/images/timeline/slide1-frame.png';
import Slide2Chups from 'src/assets/images/timeline/slide2-chups.png';
import Slide2OK from 'src/assets/images/timeline/slide2-ok.png';
import Slide3Record from 'src/assets/images/timeline/slide3-record.png';
import Slide3Stars from 'src/assets/images/timeline/slide3-stars.png';
import Slide4Lollies from 'src/assets/images/timeline/slide4-lollies.png';
import Slide4Tongue from 'src/assets/images/timeline/slide4-tongue.png';
import Slide5Award from 'src/assets/images/timeline/slide5-award.png';
import Slide5Chupa from 'src/assets/images/timeline/slide5-chupa.png';
import Slide5Lemon from 'src/assets/images/timeline/slide5-lemon.png';
import Slide6Logo from 'src/assets/images/timeline/slide6-logo.png';
import Slide6Lolly from 'src/assets/images/timeline/slide6-lolly.png';
import Slide7Bomb from 'src/assets/images/timeline/slide7-bomb.png';
import Slide7Flag from 'src/assets/images/timeline/slide7-flag.png';
import Slide7Point from 'src/assets/images/timeline/slide7-point.png';
import Slide8HelloKitty from 'src/assets/images/timeline/slide8-hellokitty.png';
import Slide8Strawberry from 'src/assets/images/timeline/slide8-strawberry.png';
import Slide9Chupa from 'src/assets/images/timeline/slide9-chupa.png';
import Slide9Label from 'src/assets/images/timeline/slide9-label.png';
import Slide10Magazine from 'src/assets/images/timeline/slide10-magazine.png';
import Slide11Globe from 'src/assets/images/timeline/slide11-globe.png';
import Slide11Thumb from 'src/assets/images/timeline/slide11-thumb.png';
import Slide12Arrow from 'src/assets/images/timeline/slide12-arrow.png';
import Slide12Photo from 'src/assets/images/timeline/slide12-photo.png';
import Slide13Photo from 'src/assets/images/timeline/slide13-photo.png';
import Slide14Fruit from 'src/assets/images/timeline/slide14-fruit.png';
import Slide14Photo from 'src/assets/images/timeline/slide14-photo.png';
import Slide15Book from 'src/assets/images/timeline/slide15-book.png';
import Slide15Logo from 'src/assets/images/timeline/slide15-logo.png';
import Slide16Chupa from 'src/assets/images/timeline/slide16-chupa.png';
import Slide16Logo from 'src/assets/images/timeline/slide16-logo.png';
import Slide17Chupa from 'src/assets/images/timeline/slide17-chupa.png';
import Slide17Doll from 'src/assets/images/timeline/slide17-doll.png';
import Slide17Hand from 'src/assets/images/timeline/slide17-hand.png';
import Slide18Chupa from 'src/assets/images/timeline/slide18-chupa.png';
import Slide18Logo from 'src/assets/images/timeline/slide18-logo.png';
import Slide19Ad from 'src/assets/images/timeline/slide19-ad.png';
import Slide20Ad from 'src/assets/images/timeline/slide20-ad.png';
import Slide21Logo from 'src/assets/images/timeline/slide21-logo.png';

import * as Styled from './Facts.styles';

enum PanelSizes {
  SMALL = '700px',
  REGULAR = '800px',
  LARGE = '900px',
}

const slides = [
  {
    images: [
      { img: Slide1ChupaHead, right: '-100px', top: '-30px' },
      { img: Slide1Frame, right: '-220px', top: '30%' },
      { bottom: '130px', img: Slide1Arrow, right: '140px' },
    ],
    size: PanelSizes.REGULAR,
    text: [
      'We are not talking about any game, not even a sport, but about the first candy on a stick in history, ours. It was called Gol® and its flavours were: strawberry, lemon, orange, cola and mint.',
      [
        'The revolutionary idea',
        'came from Enric Bernat,',
        'founder of Chupa Chups,',
        'who imagined what it would ',
        'be like to eat a candy with ',
        'a fork. Incredible, isn’t it? ',
        'And he named it that because ',
        'he said that the candy looked ',
        'like a football going into the goal, ',
        'that is, into the child’s mouth. ',
        'What imagination!',
      ],
    ],
    title: ['No goal, ', 'great goal'],
    year: '1958',
  },
  {
    images: [{ img: Slide2OK, right: '-100px', top: '50%' }],
    size: PanelSizes.REGULAR,
    text: [
      'The invention was a great idea, but Gol®, as a name, was a flash in the pan, giving way to CHUPS®.',
      <img key='slide-2-img-1' src={Slide2Chups} alt='Chups' />,
      'They had to find a cooler name, and who better to take on this challenge than an advertising agency? They went round in circles, a lot, but in the end they found it. And you quickly accepted it. WE GOT IT!',
    ],
    title: 'In search of the lost name',
    year: '1960',
  },
  {
    images: [
      { img: Slide3Record, right: '-50px', top: '18%' },
      { img: Slide3Stars, right: '-170px', top: '43%' },
    ],
    size: PanelSizes.REGULAR,
    text: [
      [
        'The power of a ',
        'good jingle is ',
        'undeniable and ',
        'thanks to it, we ',
        'changed our ',
        'name again. ',
        'From now on',
        ' we will be ',
        'Chupa Chups®.',
      ],
      [
        'Everyone sang it, ',
        'everyone liked it, ',
        'and Enric Bernat decided ',
        'to listen to his audience and rename his candy on a stick once again. ',
      ],
      'Don’t worry, there are no more changes.',
    ],
    title: 'Chupa chupa chupa chups',
    year: '1963',
  },
  {
    images: [
      { img: Slide4Tongue, right: '30px', top: '110px' },
      { bottom: '-30px', img: Slide4Lollies, right: '-180px' },
    ],
    size: PanelSizes.LARGE,
    text: [
      'Since we are all about innovation, we decided to create new flavours: Strawberry Cream and Vanilla Chocolate. To do this, we had to develop a new technology that would allow us to add milk in the manufacturing process.',
      [
        'And innovation never stops! ',
        'Our kitchens started ',
        'baking Chupa Chups® ',
        'in a serpentine fashion ',
        'and the idea of ​​making ',
        'the candies one by ',
        'one was forgotten. ',
      ],
      'We went up to 800 a day!',
    ],
    title: ['We become ', 'sweeter ', 'than ever'],
    year: '1965',
  },
  {
    images: [
      { img: Slide5Chupa, right: '-90px', top: '20px' },
      { img: Slide5Award, left: '-50px', top: '24%' },
      { bottom: '100px', img: Slide5Lemon, right: '-40px' },
    ],
    offset: ['60%', '50px'],
    size: PanelSizes.SMALL,
    text: [
      [
        'How exciting! ',
        'We won the ',
        'award for best ',
        'commercial of ',
        'the year at the ',
        'Cannes Lions ',
        'International ',
        'Advertising ',
        'Festival.',
      ],
      [
        'And we are not talking about just ',
        'any award or any festival, but the ',
        'best and most prestigious festival ',
        'of advertising creativity. ',
        'In 1968, we left.',
      ],
    ],
    title: 'And the awards arrived',
    year: '1968',
  },
  {
    images: [
      { img: Slide6Lolly, right: '-140px', top: '-120px' },
      { bottom: '200px', img: Slide6Logo, right: 0 },
    ],
    size: PanelSizes.REGULAR,
    text: [
      'We were growing a lot and we saw the need for a logo change. Who did we call? Salvador Dalí, Salvi for his friends.',
      [
        'As expected, the quirky surrealist artist ',
        'strayed from the conventional and ',
        'designed the daisy logo on a paper ',
        'napkin. Yes, yes, as you read. And in ',
        'the blink of an eye, he created one of ',
        'the most iconic ',
        'logos of all time. ',
      ],
      ['If there’s ', 'one reason ', 'we consider ', 'him a genius.'],
    ],
    title: 'Surrealism-Dali Redesign',
    year: '1969',
  },
  {
    images: [
      { img: Slide7Flag, right: '0px', top: '30%' },
      { bottom: '140px', img: Slide7Bomb, right: '-40px' },
      { bottom: '40px', img: Slide7Point, left: '-140px' },
    ],
    size: PanelSizes.LARGE,
    text: [
      'A Chupa Chups with two sticks? WRONG. We are talking about the introduction of Chupa Chups® in Japan.',
      [
        'Our Japanese ',
        'colleagues ',
        'were still ',
        'unaware of ',
        'one of the ',
        'sweetest ',
        'inventions in ',
        'history and that ',
        'had to change. ',
        'So we decided to ',
        'embark on an Asian ',
        'adventure and they welcomed ',
        'us with open arms: Arigatou.',
      ],
    ],
    title: 'One candy, two toothpicks',
    year: '1977',
  },
  {
    images: [{ img: Slide8Strawberry, right: '-130px', top: '100px' }],
    size: PanelSizes.SMALL,
    text: [
      ['Windball® is born, the first ', 'Chupa Chups® toy, so you can ', 'enjoy its flavor while having fun.'],
      <img key='slide8-image1' src={Slide8HelloKitty} alt='Hello Kitty' />,
      'We started playing in 1986 and we haven’t stopped since. But let’s not get ahead of ourselves, everything in its own time.',
    ],
    title: `We've come to play`,
    year: '1986',
  },
  {
    images: [
      { bottom: '180px', img: Slide9Label, right: '-80px' },
      { bottom: '120px', img: Slide9Chupa, left: 0 },
    ],
    size: PanelSizes.REGULAR,
    text: [
      'And suddenly, Chupa Chups® is sugar-free. Now we really have a candy for everyone.',
      [
        'However, we were unable to sell them in Spain at the time because the law ',
        'did not allow the sale of ',
        'sugar-free sweets. ',
        'Are you freaking out? ',
        'We were too.',
      ],
    ],
    title: 'No sugar please',
    year: '1988',
  },
  {
    images: [{ img: Slide10Magazine, right: '-200px', top: '180px' }],
    size: PanelSizes.SMALL,
    text: [
      [
        'Michael Jackson was ',
        'giving a concert in ',
        'Barcelona and the king ',
        'of pop could only be ',
        'sponsored by the king ',
        'of candy.',
      ],
      [
        'It was incredible, ',
        'the screams of ',
        'the singer’s fans ',
        'could be heard ',
        'throughout the city  ',
        'and we were speechless ',
        'at the sight of such a spectacle. ',
        'Great night, ',
        'great Jackson. ',
      ],
      'We will always remember him.',
    ],
    title: 'From king to king',
    year: '1988',
  },
  {
    images: [
      { img: Slide11Globe, right: '-180px', top: '230px' },
      { bottom: '170px', img: Slide11Thumb, right: '-50px' },
    ],
    offset: ['120px', '120px'],
    size: PanelSizes.REGULAR,
    text: [
      ['And suddenly, ', 'Chupa Chups® ', 'is sugar-free. ', 'Now we really ', 'have a candy ', 'for everyone.'],
      [
        'However, we were ',
        'unable to sell them ',
        'in Spain at the time ',
        'because the law did not allow ',
        'the sale of sugar-free sweets. ',
        'Are you freaking out? ',
        'We were too.',
      ],
    ],
    title: ['Next step:', ' take over', ' the world'],
    year: '1988',
  },
  {
    images: [
      { img: Slide12Photo, right: '-280px', top: '-80px' },
      { bottom: '150px', img: Slide12Arrow, right: '-170px' },
    ],
    offset: ['120px', '120px'],
    size: PanelSizes.SMALL,
    text: [
      [
        'Huge, colossal ',
        'or impressive ',
        'were the words ',
        'that were heard ',
        'when we made ',
        'the first Mega Chups®',
      ],

      [
        'It was handmade and ',
        'was a gift for former ',
        'FC Barcelona footballer ',
        'Hristo Stoichkov. 735 ',
        'grams of pure caramel ',
        'that took more than ',
        '8 hours to cool down. ',
        'And that’s not all, ',
        'it was so successful ',
        'that we decided to start ',
        'producing it as a new ',
        'product. But made of',
        ' plastic, eh!',
      ],
    ],
    title: 'XXXXXL',
    year: '1994',
  },
  {
    images: [{ bottom: '170px', img: Slide13Photo, right: '-170px' }],
    offset: ['180px', 0, 0],
    offsetTitle: '180px',
    size: PanelSizes.LARGE,
    text: [
      [
        'We can proudly say that Chupa ',
        'Chups® is the first and only candy ',
        'brand to reach space and orbit ',
        'the Earth.',
      ],
      [
        'The Russian astronauts on the MIR station missed their home and their families,',
        'but we couldn’t take them with us. ',
      ],
      [
        'But they also missed ',
        'something tasty, ',
        'healthy and easy ',
        'to eat. It was clear, ',
        'wasn’t it? Lots of ',
        'Chupa Chups® ',
        'into outer space.',
      ],
    ],
    title: 'To infinity, and beyond',
    year: '1995',
  },
  {
    images: [
      { img: Slide14Fruit, right: 0, top: '-100px' },
      { bottom: '30px', img: Slide14Photo, right: '-80px' },
    ],
    size: PanelSizes.REGULAR,
    text: [
      'Meet the Stylocordia Borealis sponge, also known as Chupa Chups.',
      'We promise this isn’t a joke. A scientific expedition to Antarctica discovered a new species of sponge and decided to nickname it with the first thing that came to mind. You can guess what it was.',
      '',
    ],
    title: 'The call of nature',
    year: '2000',
  },
  {
    images: [
      { img: Slide15Logo, left: '-40px', top: '320px' },
      { bottom: '130px', img: Slide15Book, right: '-25px' },
    ],
    offset: ['200px', '', '', '200px'],
    size: PanelSizes.REGULAR,
    text: [
      'We haven’t changed our name again, don’t panic, we’re just starting to form part of a larger family, the Italian group Perfetti-Van Melle.',
      '',
      '',
      'And how do we celebrate? By setting a world production record by making 3,015,585 Chupa Chups® in a single day!',
    ],
    title: 'Welcome chupa chups',
    year: '2006',
  },
  {
    images: [
      { img: Slide16Chupa, right: '-20px', top: '-120px' },
      { bottom: '200px', img: Slide16Logo, left: '100px' },
    ],
    size: PanelSizes.SMALL,
    text: [
      'That’s how many candles we had to blow out in 2008. 50 years! How time flies...',
      'And we are willing to continue fulfilling many, many more. Shall we fulfill them together?',
    ],
    title: '50',
    year: '2008',
  },
  {
    images: [
      { img: Slide17Hand, right: '-20px', top: '10px' },
      { bottom: '220px', img: Slide17Doll, right: '-70px' },
      { bottom: '230px', img: Slide17Chupa, left: '50px' },
    ],
    size: PanelSizes.REGULAR,
    text: [
      'He is made of cloth, he doesn’t speak and he takes life with a lot of fun.',
      [
        'Chuck was the protagonist ',
        'of our less serious ',
        'advertising campaign, ',
        'the one that proposed ',
        'seeing life in a fun way, ',
        'full of laughter ',
        'and good humor.',
      ],
      '',
    ],
    title: ['Chuck, ', 'the least ', 'serious doll'],
    year: '2010',
  },
  {
    images: [
      { img: Slide18Chupa, right: '-170px', top: '120px' },
      { bottom: '270px', img: Slide18Logo, left: '140px' },
    ],
    size: PanelSizes.REGULAR,
    text: [
      ['And Crazy Lab arrived, our crazy ', 'laboratory where incredible ', 'experiments come from.'],
      'We open our doors presenting Fun Pen, a liquid candy pen to paint Chupa Chups.',
      '',
    ],
    title: 'Very crazy experiments',
    year: '2015',
  },
  {
    images: [{ img: Slide19Ad, right: '-60px', top: '360px' }],
    size: PanelSizes.REGULAR,
    text: [
      'That ad is so cool it deserves a wave.',
      'Our latest campaign is packed with flavor, fun rhymes and lots of rhythm.',
      '',
      '',
      '',
      '',
      '',
    ],
    title: 'Chupssss',
    year: '2015',
  },
  {
    size: PanelSizes.SMALL,
    text: [
      <img key='slide20-img1' src={Slide20Ad} />,
      'Who said that fun is only for children?',
      'We have a new goal: to keep you having fun doing the things you did when you were little. Playing hide and seek? Why not? Swap the schoolyard for the shopping mall, or whatever setting you prefer, and you’ll see how the fun continues.',
    ],
    title: 'Forever fun',
    year: '2017',
  },
  {
    images: [{ bottom: '30px', img: Slide21Logo, left: '120px' }],
    size: PanelSizes.REGULAR,
    text: [
      '60 candles, no more, no less. And of course, we want to celebrate it with all of you.',
      'Games, gifts, fun, gifts, surprises, gifts. Yes, yes, lots of gifts, more than 600 to give away!',
      '',
    ],
    title: '60th Anniversary',
    year: '2018',
  },
];

const Facts = () => {
  const navigate = useNavigate();

  const slideContainerRef = useRef<HTMLDivElement>(null);
  const slideContentRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef(slides.map(() => createRef<HTMLDivElement>()));

  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [slideOffsets, setSlideOffsets] = useState<Array<number>>([]);
  const [scrollToOffsets, setScrollToOffsets] = useState<Array<number>>([]);

  useEffect(() => {
    const offsets: Array<number> = [];
    const offsetsScroll: Array<number> = [];

    slidesRef.current.map((ref) => {
      offsets.push(
        (ref.current?.getBoundingClientRect()?.left || 0) - 80 + (ref.current?.getBoundingClientRect().width || 0) / 2
      );
      offsetsScroll.push((ref.current?.getBoundingClientRect()?.left || 0) - 70);
    });
    setSlideOffsets(offsets);
    setScrollToOffsets(offsetsScroll);
  }, []);

  const handleScroll = debounce(() => {
    const scrollPosition = Math.abs(slideContentRef?.current?.getBoundingClientRect()?.left || 0);
    if (scrollPosition !== undefined) {
      if (scrollPosition > slideOffsets[activeSlide]) {
        const newIndex = slideOffsets.findIndex((offset) => offset > scrollPosition);
        ReactGA.event({
          action: `Timeline Scroll back`,
          category: 'Timeline',
        });
        setActiveSlide(newIndex);
      } else if (scrollPosition < slideOffsets[activeSlide]) {
        const newIndex = findLastIndex(slideOffsets, (offset) => offset < scrollPosition);

        ReactGA.event({
          action: `Timeline Scroll forward`,
          category: 'Timeline',
        });
        setActiveSlide(newIndex + 1);
      }
    }
  }, 50);

  useEffect(() => {
    if (slideContainerRef.current) {
      slideContainerRef.current.addEventListener('scroll', handleScroll);
    }

    return () => {
      slideContainerRef?.current?.removeEventListener('scroll', handleScroll);
    };
  }, [slideOffsets, handleScroll]);

  const prevSlide = () => {
    ReactGA.event({
      action: `Timeline Previous slide`,
      category: 'Timeline',
    });
    slideContainerRef.current?.scrollTo({ behavior: 'smooth', left: scrollToOffsets[activeSlide - 1] });
  };

  const nextSlide = () => {
    ReactGA.event({
      action: `Timeline Next Slide`,
      category: 'Timeline',
    });
    slideContainerRef.current?.scrollTo({ behavior: 'smooth', left: scrollToOffsets[activeSlide + 1] });
  };

  return (
    <Layout
      Icon={IconFacts}
      title={slides[activeSlide].year}
      labelPrimary='>>>'
      actionPrimary={nextSlide}
      actionSecondary={() => (activeSlide === 0 ? navigate('/main') : prevSlide())}
    >
      <Styled.Container ref={slideContainerRef}>
        <Styled.Content ref={slideContentRef}>
          {slides.map((s, sCount) => {
            const isEven = (sCount + 1) % 2 === 0;
            return (
              <Styled.Panel
                key={`slide-${sCount}`}
                ref={slidesRef.current[sCount]}
                style={{ marginTop: isEven ? '100px' : 0, width: s.size }}
              >
                <Bubble type={isEven ? 'yellow' : 'orange'}>
                  <h2 style={s.offset?.length ? { paddingLeft: s.offsetTitle } : {}}>
                    {Array.isArray(s.title)
                      ? s.title.map((t, tCount) => <span key={`slide-${sCount}-title-${tCount}`}>{t}</span>)
                      : s.title}
                  </h2>
                  {s.text.map((t, tCount) => {
                    return t === '' ? (
                      <br key={`slide-${sCount}-para-${tCount}`} />
                    ) : (
                      <p
                        key={`slide-${sCount}-para-${tCount}`}
                        style={s.offset?.length ? { paddingLeft: s.offset[tCount] } : {}}
                      >
                        {Array.isArray(t)
                          ? t.map((l, lCount) => <span key={`slide-${sCount}-para-${tCount}-line-${lCount}`}>{l}</span>)
                          : t}
                      </p>
                    );
                  })}
                </Bubble>
                {s.images?.map((i, iCount) => {
                  const { img, ...rest } = i;
                  return (
                    <img key={`slide-${sCount}-img-${iCount}`} src={img} style={{ position: 'absolute', ...rest }} />
                  );
                })}
              </Styled.Panel>
            );
          })}
        </Styled.Content>
      </Styled.Container>
      <Styled.YearDashes />
    </Layout>
  );
};

export default Facts;
