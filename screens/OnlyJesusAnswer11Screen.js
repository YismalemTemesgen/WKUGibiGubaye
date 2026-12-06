import React from 'react';
import { Page, Question, AnswerLabel, H, P, T, Bullet, Quote } from './OnlyJesusKit';

export default function OnlyJesusAnswer11Screen() {
  return (
    <Page>
      <Question text="ኢየሱስ 'እኔና አብ አንድ ነን' ካለ ፣ አብና ወልድ አንድ አካል መሆናቸውን አያረጋግጥም?" />

      <AnswerLabel />

      <H>የባሕርይ አንድነት እንጂ የአካል ነጠላነት አይደለም</H>

      <P>
        ይህ ጥቅስ (ዮሐንስ 10:30) የአካል አንድነትን ሳይሆን ፣ በመለኮታዊ ባሕርይ ፣ በሥልጣን ፣ በክብርና
        በህልውና እኩል መሆናቸውን የሚያሳይ ታላቅ ምስክርነት ነው።
      </P>

      <Bullet lead="ቋንቋዊ ማስረጃ ፦">
        በግሪኩ <T>አንድ</T> (Hen) የሚለው ቃል በባሕርይ አንድ መሆንን እንጂ አንድ አካልነትን (Heis)
        አይገልጽም። ጌታ
      </Bullet>

      <Quote>እኔና አብ</Quote>

      <P>(ሁለት አካላት) በማለት ጀምሮ ፣</P>

      <Quote>አንድ ነን</Quote>

      <P>
        (አንድ ባሕርይ) በማለት ጨርሷል። አንድ አካል ቢሆኑ ኖሮ <T>እኔ አብ ነኝ</T> ይል ነበር።
      </P>

      <Bullet lead="አመክንዮአዊ ትንታኔ ፦">
        ሁለት ሰዎች <T>በሐሳብ አንድ ነን</T> ወይም <T>በትዳር አንድ ነን</T> ቢሉ ፣ ሁለት አካላት መሆናቸው ቀርቶ
        አንድ አካል ሆኑ ማለት አይደለም። ክርስቶስና አብም በባሕርይ አንድ ሲሆኑ በአካል ግን የተለያዩ ናቸው። ይህ
        አንድነት <T>አብሮነትን</T> እንጂ <T>መጠፋፋትን</T> አያሳይም።
      </Bullet>
    </Page>
  );
}